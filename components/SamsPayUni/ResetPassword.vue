<template>
    <login-layout>

        <!-- Login-->
        <div class="d-flex col-lg-4 align-items-center auth-bg px-2 p-lg-5">
            <div class="col-12 col-sm-8 col-md-6 col-lg-12 px-xl-2 mx-auto">
                <h2 class="card-title font-weight-bold mb-1">Set New Password 🔒</h2>
                <!-- <p class="card-text mb-2">Enter your email and we'll send you instructions to reset your password</p> -->
                <div class="forgot-password-form mt-2">
                    <div class="form-group">
                        <label class="form-label" for="forgot-password-email">Email</label>
                        <input class="form-control" type="text" name="email" placeholder="john@example.com"
                            aria-describedby="forgot-password-email" v-model="form.new_password.email" autofocus=""
                            tabindex="1" />
                    </div>
                    <div class="form-group">
                        <div class="d-flex justify-content-between">
                            <label>Password <span class="text-danger">*</span></label>
                        </div>
                        <div class="input-group input-group-merge form-password-toggle">
                            <input class="form-control form-control-merge"
                                :type="isPasswordVisible ? 'text' : 'password'" v-model="form.new_password.password"
                                @keyup="localPasswordCheck" />
                            <div class="input-group-append"><span class="input-group-text cursor-pointer"
                                    @click="togglePasswordVisibility"><i class="fa"
                                        :class="{ 'fa-eye': isPasswordVisible, 'fa-eye-slash': !isPasswordVisible }"></i></span>
                            </div>
                        </div>
                    </div>
                    <div class="form-group">
                        <div class="d-flex justify-content-between">
                            <label>Confirm Password <span class="text-danger">*</span></label>
                        </div>
                        <div class="input-group input-group-merge form-password-toggle">
                            <input class="form-control form-control-merge"
                                :type="isConfirmPasswordVisible ? 'text' : 'password'"
                                v-model="form.new_password.confirm_password" @keyup="localPasswordCheck" />
                            <div class="input-group-append"><span class="input-group-text cursor-pointer"
                                    @click="toggleConfirmPasswordVisibility"><i class="fa"
                                        :class="{ 'fa-eye': isConfirmPasswordVisible, 'fa-eye-slash': !isConfirmPasswordVisible }"></i></span>
                            </div>
                        </div>
                    </div>
                    <div class="mt-1">
                        <span>
                            <check-icon size="1.5x" class="custom-class text-success"
                                v-if="errorMessages.character"></check-icon>
                            <x-icon size="1.5x" class="custom-class text-warning"
                                v-if="!errorMessages.character"></x-icon>
                            At least 8 character long.
                        </span><br>
                        <span>
                            <check-icon size="1.5x" class="custom-class text-success"
                                v-if="errorMessages.lowercase"></check-icon>
                            <x-icon size="1.5x" class="custom-class text-warning"
                                v-if="!errorMessages.lowercase"></x-icon>
                            One lowercase character
                        </span><br>
                        <span>
                            <check-icon size="1.5x" class="custom-class text-success"
                                v-if="errorMessages.uppercase"></check-icon>
                            <x-icon size="1.5x" class="custom-class text-warning"
                                v-if="!errorMessages.uppercase"></x-icon>
                            One uppercase character
                        </span><br>
                        <span>
                            <check-icon size="1.5x" class="custom-class text-success"
                                v-if="errorMessages.number"></check-icon>
                            <x-icon size="1.5x" class="custom-class text-warning" v-if="!errorMessages.number"></x-icon>
                            One Number
                        </span><br>
                        <span>
                            <check-icon size="1.5x" class="custom-class text-success"
                                v-if="errorMessages.symbol"></check-icon>
                            <x-icon size="1.5x" class="custom-class text-warning" v-if="!errorMessages.symbol"></x-icon>
                            One special character
                        </span><br>
                        <span>
                            <check-icon size="1.5x" class="custom-class text-success"
                                v-if="errorMessages.confirm_password"></check-icon>
                            <x-icon size="1.5x" class="custom-class text-warning"
                                v-if="!errorMessages.confirm_password"></x-icon>
                            Confirm password not match.
                        </span><br>
                    </div>
                    <button class="btn btn-primary btn-block" type="button" tabindex="4"
                        v-on:click="set_new_password()">Update Password</button>
                </div>
                <p class="text-center mt-2">
                    <router-link to="/login">
                        <i data-feather="chevron-left"></i> Back to login
                    </router-link>
                </p>
            </div>
            <p class="text-center copyright">
                <span>Copyright &copy; {{ dYear(new Date()) }} SAMS Pay. All rights reserved.</span>
            </p>
        </div>
        <!-- /Login-->
    </login-layout>
</template>
<script>
import LoginLayout from './LoginLayout.vue';
import { CheckIcon, XIcon } from 'vue-feather-icons';

export default {
    name: 'forgotPassword',
    components: { LoginLayout, CheckIcon, XIcon },
    data: function () {
        return {
            form: {
                new_password: {
                    email: '',
                    password: '',
                    confirm_password: ''
                }
            },
            invalid_token: '',
            errorMessages: {},
            isPasswordVisible: false,
            isConfirmPasswordVisible: false,
        };
    },
    methods: {
        togglePasswordVisibility: function (event) {
            this.isPasswordVisible = !this.isPasswordVisible;
            event.target.type = this.isPasswordVisible ? 'text' : 'password';
        },
        toggleConfirmPasswordVisibility: function (event) {
            this.isConfirmPasswordVisible = !this.isConfirmPasswordVisible;
            event.target.type = this.isConfirmPasswordVisible ? 'text' : 'password';
        },
        localPasswordCheck() {
            let pwd = this.form.new_password.password;
            let confirmPwd = this.form.new_password.confirm_password;

            this.errorMessages = {
                character: pwd.length >= 8,
                lowercase: /[a-z]/.test(pwd),
                uppercase: /[A-Z]/.test(pwd),
                number: /\d/.test(pwd),
                symbol: /[!@#$%^&*(),.?":{}|<>]/.test(pwd),
                confirm_password: pwd === confirmPwd && confirmPwd.length > 0
            };

            // Return true if all pass
            return Object.values(this.errorMessages).every(v => v === true);
        },
        password_validation_check: async function () {

            var ref = this;
            var jq = ref.jq();
            if (!this.localPasswordCheck()) {
                ref.alert('Please fix password requirements before continuing', 'warning');
                return;
            }
            try {
                var res = await jq.post(ref.url('api/v1/agent/auth/password_validation_check'), ref.form.new_password);
                ref.errorMessages = res
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        reset_forms: function () {
            var ref = this;
            ref.form.new_password.email = '';
            ref.form.new_password.password = '';
            ref.form.new_password.confirm_password = '';
        },
        set_new_password: async function () {

            var ref = this;
            var jq = ref.jq();
            var url = ref.url('api/v1/university/auth/set_new_password');
            ref.wait_me('.forgot-password-form');
            ref.form.new_password.password_reset_token = this.$route.params.password_reset_token
            var form_data = ref.form.new_password;

            try {

                var res = await jq.post(url, form_data);
                ref.alert(res.msg);
                ref.reset_forms();
                ref.$router.push('/login');

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            } finally {
                ref.wait_me('.forgot-password-form', 'hide');
            }

        }
    },
    mounted: function () {
        var jq = this.jq();
        jq('body').addClass('blank-page');
    },
    created: function () {
        this.setup_urls();
        localStorage.clear('uni_api_token');
    }
}
</script>

<style scoped>
@import "../../static/vuexy/app-assets/css/pages/page-auth.css";

.login_cover_image {
    position: relative;
}

.login_cover_image img {
    position: absolute;
    left: 0;
    left: 0;
    top: 0;
    height: 100%;
    width: 100%;
}

.copyright {
    position: absolute;
    bottom: 0;
    left: 90px;
    color: #d8d6de;
}
</style>