<template>
    <section class="login">
        <!-- BEGIN: Content-->
        <div class="app-content content wait_me">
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
                                <!-- <img :src="url('static/vuexy/images/logo.png')" width="100"> -->
                                <img :src="cn($store.state.site , 'university.agent_logo_url')" width="200" v-on:error="img_on_error">
                            </a>
                            <!-- /Brand logo-->
                            <!-- Left Text-->
                            <div class="d-none d-lg-flex col-lg-8 align-items-center p-5 signup_cover_image">
                                <!-- <div class="w-100 d-lg-flex align-items-center justify-content-center px-5"><img class="img-fluid" :src="url('static/vuexy/app-assets/images/pages/register-v2.svg')" alt="Login V2" /></div> -->
                               <template v-if="$store.state.site.university.agent_cover_url">
                                   <img class="img-fluid" :src="cn($store.state.site , 'university.agent_cover_url')" alt="Agent Logo" v-on:error="img_on_error" />
                               </template>
                            </div>
                            <!-- /Left Text-->
                            <!-- Login-->
                            <div class="d-flex col-lg-4 align-items-center auth-bg px-2 p-lg-5">
                                <div class="col-12 col-sm-8 col-md-6 col-lg-12 px-xl-2 mx-auto">
                                    <button class="btn btn-outline-primary toast-basic-toggler mt-2"
                                        style="display:none">Toast</button>
                                    <h2 class="card-title font-weight-bold p-0">Welcome!</h2>
                                    <h5 class="card-title font-weight-bold mb-1 mt-m">{{ cn(this.$store.state.site, 'university.name', 'Loading...') }}
                                        Commission Management System.</h5>
                                    <p class="card-text mb-2">Please activate your account to get started.</p>
                                    <div class="alert alert-danger" role="alert" v-show="invalid_token">
                                        <div class="alert-body text-center" v-html="invalid_token"></div>
                                    </div>
                                    <div class="add_region_form mt-2">
                                        <div class="form-group">
                                            <label class="form-label">Email <span class="text-danger">*</span></label>
                                            <input readonly class="form-control" type="text" placeholder="Email Address"
                                                aria-describedby="login-email" autofocus="" tabindex="1"
                                                v-model="form.agent.email" />
                                        </div>
                                        <div class="form-group">
                                            <div class="d-flex justify-content-between">
                                                <label>Password <span class="text-danger">*</span></label>
                                            </div>
                                            <div class="input-group input-group-merge form-password-toggle">
                                                <input class="form-control form-control-merge"
                                                    :type="isPasswordVisible ? 'text' : 'password'"
                                                    v-model="form.agent.password" @keyup="localPasswordCheck" />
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
                                                    v-model="form.agent.confirm_password" @keyup="localPasswordCheck" />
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
                                        <div class="form-group">
                                            <div class="custom-control custom-checkbox">
                                                <input class="custom-control-input" v-model="form.agent.agree_check"
                                                    id="register-privacy-policy" type="checkbox" tabindex="4" />
                                                <!-- <label class="custom-control-label" for="register-privacy-policy">I agree to<a href="https://www.samsglobal.co.uk/privacy-policy" target="_blank">&nbsp;privacy policy & terms</a></label> -->
                                                <label class="custom-control-label" for="register-privacy-policy">I
                                                    agree to privacy policy & terms</label>
                                            </div>
                                        </div>
                                        <div class="form-group note_msg">
                                            <div class="custom-control pl-0">
                                                <p class="mb-0 text-success">Please Note: The University does not keep a
                                                    copy of your password. Please make a note of your password and keep
                                                    it safe. You will need this password each time you login to our
                                                    system.</p>
                                            </div>
                                        </div>
                                        <div class="col-md-12">
                                            <div class="row">
                                                <!-- <div class="col-md-6"  style="padding-left: 0px;">
                                                <button type="button" class="btn btn-outline-secondary btn-block" tabindex="5" v-on:click="reset_agent_form()">Reset</button>
                                            </div> -->
                                                <div class="col-md-12 text-right">
                                                    <button type="button" class="btn btn-primary cust_btn w-100" tabindex="4"
                                                        v-on:click="agent_signup()">Activate Now</button>
                                                </div>
                                            </div>


                                        </div>
                                    </div>
                                    <!-- <p class="text-center mt-2"><span>Already have an account?</span><a href="/login"><span>&nbsp;Sign in instead</span></a></p> -->

                                </div>
                            </div>
                            <!-- /Login-->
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
    name: 'AddRegion',
    components: {
        CheckIcon, XIcon
    },
    data: () => {
        return {
            form: {
                agent: {
                    email: '',
                    password: '',
                    confirm_password: '',
                    agree_check: false,
                    signup_token: ''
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
            let pwd = this.form.agent.password;
            let confirmPwd = this.form.agent.confirm_password;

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
                var res = await jq.post(ref.url('api/v1/agent/auth/password_validation_check'), ref.form.agent);
                ref.errorMessages = res
                // console.log('errorMessages', ref.errorMessages)
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
        },
        agent_signup: async function () {

            var ref = this;
            var jq = ref.jq();
            if (!this.localPasswordCheck()) {
                ref.alert('Please fix password requirements before continuing', 'warning');
                return;
            }
            if (!ref.form.agent.agree_check) {
                ref.alert('Please make sure have agreed to privacy policy & terms', 'warning');
                return;
            }
            try {
                ref.wait_me('.add_region_form');
                ref.form.agent.signup_token = this.$route.params.signup_token
                var res = await jq.post(ref.url('api/v1/agent/auth/signup'), ref.form.agent);
                ref.alert(res.msg);
                ref.reset_agent_form();

                localStorage.setItem('agent_api_token', res.data.api_token);
                ref.$store.commit('setApiToken', res.data.api_token);
                ref.ajax_setup('agent_api_token');

                ref.$store.commit('siteInfo', {
                    key: 'auth_user',
                    val: res.data.user
                });

                ref.$store.commit('siteInfo', {
                    key: 'agent_company',
                    val: res.data.agent_company
                });

                ref.$router.push('/account-settings');
            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.add_region_form', 'hide');
            }

        },
        reset_agent_form: function () {
            var ref = this;
            ref.form.agent.email = '';
            ref.form.agent.password = '';
            ref.form.agent.confirm_password = '';
        },
        getDataByToken: async function () {

            var ref = this;
            var jq = ref.jq();
            try {
                ref.wait_me('.wait_me');
                const params = Object.assign({}, { signup_token: this.$route.params.signup_token })
                const res = await jq.get(ref.url('api/v1/agent/auth/get_agent_invitation_data_by_signup_token'), params);
                //console.log('res', res)

                ref.form.agent.email = res.data.signup_email;

                var user_signed_up = res.data.user_signed_up;

                if (user_signed_up) {
                    ref.alert('This email address already registered. Please login by using your registered password.', 'info', () => {
                        ref.$router.push({ name: 'Login' });
                    });
                }

            } catch (err) {
                this.invalid_token = ref.err_msg(err, 'error');
            } finally {
                ref.wait_me('.wait_me', 'hide');
            }
        },
    },
    mounted: function () {
        var jq = this.jq();
        jq('body').addClass('blank-page');
        this.getDataByToken()
    },
    created() {
        this.setup_urls();
    },
}
</script>

<style>
.signup_cover_image {
    position: relative;
}

.signup_cover_image img {
    position: absolute;
    left: 0;
    left: 0;
    top: 0;
    height: 100%;
    width: 100%;
}

.mt-m {
    margin-top: -15px;
}

.login .cust_btn.btn-primary {
    border-color: rgb(105 102 175) !important;
    background: #6966af !important;
    border-radius: 0.357rem !important;
}

.login .auth-wrapper .note_msg .custom-control {
    border: 1px solid #d9d9d9;
    padding: 12px 16px !important;
    border-radius: .375rem;
}
</style>