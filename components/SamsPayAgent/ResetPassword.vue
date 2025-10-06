<template>
    <section class="forgot-password">
        <div class="app-content content ">
            <div class="content-overlay"></div>
            <div class="header-navbar-shadow"></div>
            <div class="content-wrapper mt-0">
                <div class="content-header row">
                </div>
                <div class="content-body">
                    <div class="auth-wrapper auth-v2">
                        <div class="auth-inner row m-0">
                            <!-- Brand logo-->
                            <a class="brand-logo" href="javascript:void(0);" v-if="$store.state.site.university.agent_logo_url">
                                <img :src="cn($store.state.site , 'university.agent_logo_url')" height="50" v-on:error="img_on_error" />
                            </a>
                            <!-- /Brand logo-->
                            <!-- Left Text-->
                            <div class="d-none d-lg-flex col-lg-8 align-items-center p-5 login_cover_image">
                               <template v-if="$store.state.site.university.agent_cover_url">

                                   <img class="img-fluid" :src="cn($store.state.site , 'university.agent_cover_url')" alt="Agent Logo" v-on:error="img_on_error" />
                               </template>
                                
                            </div>
                            <!-- /Left Text-->
                            <!-- Forgot password-->
                            <div class="d-flex col-lg-4 align-items-center auth-bg px-2 forgot-password-form">
                                <div class="col-12 col-sm-8 col-md-6 col-lg-12 px-xl-2 mx-auto">
                                    <h2 class="card-title font-weight-bold p-0">Welcome!</h2>
                                    <h5 class="card-title font-weight-bold mb-1 mt-m">{{ cn(this.$store.state.site, 'university.name', 'Loading...') }}
                                        Commission Management System.</h5>
                                    <h2 class="card-title font-weight-bold mb-1">Set New Password 🔒</h2>
                                    <!-- <p class="card-text mb-2">Enter your email and we'll send you instructions to reset your password</p> -->
                                    <div class="mt-2">
                                        <div class="form-group">
                                            <label class="form-label" for="forgot-password-email">Email</label>
                                            <input class="form-control" type="text" name="email"
                                                placeholder="john@example.com" aria-describedby="forgot-password-email"
                                                v-model="form.new_password.email" autofocus="" tabindex="1" />
                                        </div>
                                        <div class="form-group">
                                            <div class="d-flex justify-content-between">
                                                <label>Password <span class="text-danger">*</span></label>
                                            </div>
                                            <div class="input-group input-group-merge form-password-toggle">
                                                <input class="form-control form-control-merge"
                                                    :type="isPasswordVisible ? 'text' : 'password'"
                                                    v-model="form.new_password.password" @keyup="localPasswordCheck" />
                                                <div class="input-group-append"><span
                                                        class="input-group-text cursor-pointer"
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
                                                    v-model="form.new_password.confirm_password"
                                                    @keyup="localPasswordCheck" />
                                                <div class="input-group-append"><span
                                                        class="input-group-text cursor-pointer"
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
                                                <x-icon size="1.5x" class="custom-class text-warning"
                                                    v-if="!errorMessages.number"></x-icon>
                                                One Number
                                            </span><br>
                                            <span>
                                                <check-icon size="1.5x" class="custom-class text-success"
                                                    v-if="errorMessages.symbol"></check-icon>
                                                <x-icon size="1.5x" class="custom-class text-warning"
                                                    v-if="!errorMessages.symbol"></x-icon>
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
                                        <button class="btn btn-primary btn-block cust_btn mt-1" type="button"
                                            tabindex="4" v-on:click="set_new_password()">Update Password</button>
                                    </div>
                                    <p class="text-center mt-2">
                                        <router-link to="/login">
                                            <i data-feather="chevron-left"></i> Back to login
                                        </router-link>
                                    </p>
                                </div>
                            </div>
                            <!-- /Forgot password-->
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script>
import { CheckIcon, XIcon } from 'vue-feather-icons'

export default {
    name: 'forgotPassword',
    components: {
        CheckIcon, XIcon
    },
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
            if (!this.localPasswordCheck()) {
                ref.alert('Please fix password requirements before continuing', 'warning');
                return;
            }
            var url = ref.url('api/v1/agent/auth/set_new_password_uclan_agent');
            ref.wait_me('.forgot-password-form');
            ref.form.new_password.password_reset_token = this.$route.params.password_reset_token
            var form_data = ref.form.new_password;

            try {

                var res = await jq.post(url, form_data);
                ref.alert(res.msg);
                ref.reset_forms();
                ref.$router.push('/');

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
        localStorage.removeItem('agent_api_token');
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
</style>
